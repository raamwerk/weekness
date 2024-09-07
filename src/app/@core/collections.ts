import { DayConverter } from './converters/day.converter';
import { TodoConverter } from './converters/todo.converter';
import { createInjectableCollection } from './util/util';

export const DAYS_COLLECTION = createInjectableCollection('days', DayConverter);
export const TODOS_COLLECTION = createInjectableCollection('todos', TodoConverter);
