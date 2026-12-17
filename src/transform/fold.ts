import { assign, difference, keys, pick } from '@antv/util';
import { DataSet } from '../data-set';
import { getFields } from '../util/option-parser';
import { View } from '../view';

const DEFAULT_OPTIONS: Partial<Options> = {
  fields: [],
  key: 'key',
  retains: [],
  value: 'value',
};

export interface Options {
  key?: string;
  value?: string;
  fields?: string[];
  retains?: string[];
}

DataSet.registerTransform('fold', (dataView: View, options: Options) => {
  options = assign({} as Options, DEFAULT_OPTIONS, options);
  let fields = getFields(options);
  if (fields.length === 0) {
    console.warn('warning: option fields is not specified, will fold all columns.');
    fields = dataView.getColumnNames();
  }
  const { key, value, retains } = options;
  const resultRows: any[] = [];
  dataView.rows.forEach((row) => {
    const retainedFields = retains && retains.length ? retains : difference(keys(row), fields);
    fields.forEach((field) => {
      const resultRow = pick(row, retainedFields);
      resultRow[key] = field;
      resultRow[value] = row[field];
      resultRows.push(resultRow);
    });
  });
  dataView.rows = resultRows;
});
