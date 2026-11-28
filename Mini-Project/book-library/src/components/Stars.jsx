function Stars({ value, onChange }) {
  return (
    <div className={onChange ? 'stars editable' : 'stars'}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={n <= value ? 'on' : ''}
          onClick={() => onChange && onChange(n)}
        >
          ★
        </span>
      ))}
    </div>
  )
}

export default Stars
