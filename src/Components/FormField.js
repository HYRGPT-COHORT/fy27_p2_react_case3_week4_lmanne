function FormField({ label, name, type = 'text', value, onChange, error }) {
  return (
    <div className="mb-3">
      <label className="form-label fw-bold" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        className={`form-control ${error ? 'is-invalid' : ''}`}
      />
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
}

export default FormField;