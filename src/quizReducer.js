
export const initialState = {
  questions: [],
  status: 'loading',
  index: 0,
}

export function quizReducer(state, action) {
  switch (action.type) {
    case 'loaded':
      return { ...state, questions: action.questions, status: 'ready' }
    case 'failed':
      return { ...state, status: 'error' }
    case 'start':
      return { ...state, status: 'active', index: 0 }
    default:
      throw new Error('Unknown action: ' + action.type)
  }
}
