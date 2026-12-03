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
    if (values.url.trim()) {
        try {
            const { protocol } = new URL(values.url.trim());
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
    const [errors, setErrors] = useState({});

    function handleChange(e) {
        const { name, value } = e.target;
        setValues((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        const found = validate(values);
        setErrors(found);
        if (Object.keys(found).length > 0) return;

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

    const fieldClass = (name) => `field${errors[name] ? ' invalid' : ''}`;

    return (
        <form className="panel" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
                <div className={fieldClass('company')}>
                    <label htmlFor="company">Company</label>
                    <input id="company" name="company" value={values.company} onChange={handleChange} />
                    {errors.company && <div className="message">{errors.company}</div>}
                </div>
                <div className={fieldClass('role')}>
                    <label htmlFor="role">Role</label>
                    <input id="role" name="role" value={values.role} onChange={handleChange} />
                    {errors.role && <div className="message">{errors.role}</div>}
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
                    <input
                        id="appliedOn"
                        name="appliedOn"
                        type="date"
                        value={values.appliedOn}
                        onChange={handleChange}
                    />
                    {errors.appliedOn && <div className="message">{errors.appliedOn}</div>}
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
                    <input
                        id="url"
                        name="url"
                        type="url"
                        value={values.url}
                        onChange={handleChange}
                        placeholder="https://..."
                    />
                    {errors.url && <div className="message">{errors.url}</div>}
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
