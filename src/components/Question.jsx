
import { useEffect, useRef } from 'react'

function optionClass(i, answer, correct) {
  if (answer === null)
    return 'cursor-pointer border-stone-300 hover:border-[#8B1C2C]'

  if (i === correct)
    return 'border-teal-600 bg-teal-50'

  if (i === answer)
    return 'border-red-500 bg-red-50'

  return 'border-stone-200 opacity-50'
}

function Question({
  question,
  answer,
  isLast,
  dispatch,
  lifelineUsed,
  hiddenOptions,
}) {
  const nextRef = useRef(null)

  useEffect(() => {
    if (answer !== null) {
      nextRef.current?.focus()
    }
  }, [answer])

  useEffect(() => {
    function handleKeyDown(e) {
      if (answer !== null) return

      if (
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(
          e.target.tagName
        )
      ) return

      if (['1', '2', '3', '4'].includes(e.key)) {
        const option = Number(e.key) - 1

        if (hiddenOptions.includes(option)) return

        dispatch({
          type: 'answer',
          option,
        })
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown
      )
    }
  }, [answer, dispatch, hiddenOptions])

  let nextLabel = 'Next'
  if (isLast) nextLabel = 'Finish'

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-[#8B1C2C]">
        {question.topic}
      </p>

      <h2 className="mb-5 text-xl font-semibold">
        {question.question}
      </h2>

      <div className="flex flex-col gap-3">
        {question.options.map((option, i) => {
          if (hiddenOptions.includes(i)) return null

          return (
            <button
              key={option}
              type="button"
              disabled={answer !== null}
              onClick={() =>
                dispatch({
                  type: 'answer',
                  option: i,
                })
              }
              className={
                'rounded-lg border-2 px-4 py-3 text-left ' +
                optionClass(i, answer, question.answer)
              }
            >
              {i + 1}. {option}
            </button>
          )
        })}
      </div>

      {!lifelineUsed && answer === null && (
        <button
          type="button"
          onClick={() => dispatch({ type: 'lifeline' })}
          className="mt-4 w-full cursor-pointer rounded-lg bg-amber-500 py-2 font-semibold text-white hover:bg-amber-600"
        >
          Use 50/50
        </button>
      )}

      {answer !== null && (
        <button
          ref={nextRef}
          type="button"
          onClick={() => dispatch({ type: 'next' })}
          className="mt-5 w-full cursor-pointer rounded-lg bg-[#8B1C2C] py-3 font-semibold text-white hover:bg-[#6E1522]"
        >
          {nextLabel}
        </button>
      )}
    </div>
  )
}

export default Question
