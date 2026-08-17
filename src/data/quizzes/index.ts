import type { Quiz } from '../../types'
import {
  variablesCheckpointQuiz,
  operatorsCheckpointQuiz,
  stringsCheckpointQuiz,
  listsDictsCheckpointQuiz,
  loopsConditionalsCheckpointQuiz,
  functionsCheckpointQuiz,
  datesCheckpointQuiz,
  errorHandlingCheckpointQuiz,
  module1Quiz,
} from './module1'
import {
  csvCheckpointQuiz,
  excelCheckpointQuiz,
  pandasIntroCheckpointQuiz,
  joinsCheckpointQuiz,
  pivotsCheckpointQuiz,
  cleaningCheckpointQuiz,
  writingOutputCheckpointQuiz,
  module2Quiz,
} from './module2'
import { chartsCheckpointQuiz, capstoneCheckpointQuiz, module3Quiz } from './module3'

export const checkpointQuizById: Record<string, Quiz> = {
  variables: variablesCheckpointQuiz,
  operators: operatorsCheckpointQuiz,
  strings: stringsCheckpointQuiz,
  'lists-dicts': listsDictsCheckpointQuiz,
  'loops-conditionals': loopsConditionalsCheckpointQuiz,
  functions: functionsCheckpointQuiz,
  dates: datesCheckpointQuiz,
  'error-handling': errorHandlingCheckpointQuiz,
  csv: csvCheckpointQuiz,
  excel: excelCheckpointQuiz,
  'pandas-intro': pandasIntroCheckpointQuiz,
  joins: joinsCheckpointQuiz,
  pivots: pivotsCheckpointQuiz,
  cleaning: cleaningCheckpointQuiz,
  'writing-output': writingOutputCheckpointQuiz,
  charts: chartsCheckpointQuiz,
  capstone: capstoneCheckpointQuiz,
}

export const moduleQuizById: Record<string, Quiz> = {
  'module-1': module1Quiz,
  'module-2': module2Quiz,
  'module-3': module3Quiz,
}
