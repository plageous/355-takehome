import { useState } from 'react';
import { Link } from 'react-router-dom';
import { STATUSES, STATUS_LABELS } from '../statuses';
 
function today() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
 
export const blankApplication = () => ({
    company: '',
    role: '',
    status: STATUSES[0],
    appliedOn: today(),
    source: '',
    url: '',
    notes: ''
});
 
function validate(values) {
    const errors = {};
 
    if (!values.company.trim()) errors.company = 'Company is required.';
    if (!values.role.trim()) errors.role = 'Role is required.';
 
    if (!values.appliedOn) errors.appliedOn = 'Applied date is required.';
    else if (values.appliedOn > today()) errors.appliedOn = 'Applied date cannot be in the future.';
 
    const url = values.url.trim();
    if (url) {
        try {
            const { protocol } = new URL(url);
            if (protocol !== 'http:' && protocol !== 'https:') throw new Error();
        } catch {
            errors.url = 'Enter a full link starting with http:// or https://';
        }
    }
 
    return errors;
}
 
export default function ApplicationForm({
    initialValues = blankApplication(),
    onSubmit,
    submitLabel = 'Save',
    cancelTo = '/'
}) {
    const [values, setValues] = useState({
        company: initialValues.company ?? '',
        role: initialValues.role ?? '',
        status: initialValues.status ?? STATUSES[0],
        appliedOn: initialValues.appliedOn ?? today(),
        source: initialValues.source ?? '',
        url: initialValues.url ?? '',
        notes: initialValues.notes ?? ''
    });
 
    const errors = validate(values);
    const isValid = Object.keys(errors).length === 0;
 
    const [touched, setTouched] = useState({});
    const [submitAttempted, setSubmitAttempted] = useState(false);
 
    const showError = (name) => (submitAttempted || touched[name]) && errors[name];
 
    function handleChange(e) {
        const { name, value } = e.target;
        setValues((prev) => ({ ...prev, [name]: value }));
    }
 
    function handleBlur(e) {
        const { name } = e.target;
        setTouched((prev) => ({ ...prev, [name]: true }));
    }
 
    function handleSubmit(e) {
        e.preventDefault();
        setSubmitAttempted(true);
        if (!isValid) return; // invalid form never gets submitted
 
        onSubmit({
            company: values.company.trim(),
            role: values.role.trim(),
            status: values.status,
            appliedOn: values.appliedOn,
            source: values.source.trim(),
            url: values.url.trim(),
            notes: values.notes.trim()
        });
    }
 
    const inputProps = (name) => ({
        id: name,
        name,
        value: values[name],
        onChange: handleChange,
        onBlur: handleBlur,
        'aria-invalid': showError(name) ? true : undefined,
        'aria-describedby': showError(name) ? `${name}-error` : undefined
    });
 
    const fieldClass = (name) => `field${showError(name) ? ' invalid' : ''}`;
 
    const errorMessage = (name) =>
        showError(name) && (
            <div className="message" id={`${name}-error`}>
                {errors[name]}
            </div>
        );
 
    return (
        <form className="panel" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
                <div className={fieldClass('company')}>
                    <label htmlFor="company">Company</label>
                    <input {...inputProps('company')} />
                    {errorMessage('company')}
                </div>
                <div className={fieldClass('role')}>
                    <label htmlFor="role">Role</label>
                    <input {...inputProps('role')} />
                    {errorMessage('role')}
                </div>
            </div>
 
            <div className="form-row">
                <div className="field">
                    <label htmlFor="status">Status</label>
                    <select id="status" name="status" value={values.status} onChange={handleChange}>
                        {STATUSES.map((s) => (
                            <option key={s} value={s}>
                                {STATUS_LABELS[s]}
                            </option>
                        ))}
                    </select>
                </div>
                <div className={fieldClass('appliedOn')}>
                    <label htmlFor="appliedOn">Applied on</label>
                    <input {...inputProps('appliedOn')} type="date" max={today()} />
                    {errorMessage('appliedOn')}
                </div>
            </div>
 
            <div className="form-row">
                <div className="field">
                    <label htmlFor="source">Source</label>
                    <input
                        id="source"
                        name="source"
                        value={values.source}
                        onChange={handleChange}
                        placeholder="e.g. LinkedIn, referral"
                    />
                </div>
                <div className={fieldClass('url')}>
                    <label htmlFor="url">Posting URL</label>
                    <input {...inputProps('url')} type="url" placeholder="https://..." />
                    {errorMessage('url')}
                </div>
            </div>
 
            <div className="field">
                <label htmlFor="notes">Notes</label>
                <textarea id="notes" name="notes" rows={4} value={values.notes} onChange={handleChange} />
            </div>
 
            <div className="actions">
                <button type="submit" className="btn btn-primary">
                    {submitLabel}
                </button>
                <Link className="btn" to={cancelTo}>
                    Cancel
                </Link>
            </div>
        </form>
    );
}