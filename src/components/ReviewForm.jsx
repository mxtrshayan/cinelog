import { Save, Star } from 'lucide-react'
import { useState } from 'react'

const statuses = ['Plan to watch', 'Watching', 'Watched', 'Paused', 'Dropped']

function ReviewForm({ initialValues, onSubmit, submitLabel = 'Save entry' }) {
  const [rating, setRating] = useState(initialValues?.rating || 0)
  const [status, setStatus] = useState(initialValues?.status || statuses[0])
  const [review, setReview] = useState(initialValues?.review || '')

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit({ rating: Number(rating), status, review: review.trim() })
  }

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <label>
        Watch status
        <select value={status} onChange={(event) => setStatus(event.target.value)}>
          {statuses.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label>
        Your rating
        <div className="rating-control" aria-label="Rating out of 10">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((value) => (
            <button
              className={value <= rating ? 'active' : ''}
              key={value}
              type="button"
              onClick={() => setRating(value)}
              title={`${value} out of 10`}
            >
              <Star size={16} fill="currentColor" />
            </button>
          ))}
        </div>
      </label>

      <label>
        Review
        <textarea
          value={review}
          rows="5"
          placeholder="What stood out?"
          onChange={(event) => setReview(event.target.value)}
        />
      </label>

      <button className="button primary" type="submit">
        <Save size={17} />
        {submitLabel}
      </button>
    </form>
  )
}

export default ReviewForm
