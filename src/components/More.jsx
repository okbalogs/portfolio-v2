import { useId, useState } from 'react';

// Phone-only "read more". On wider screens CSS always shows the content and
// hides the button, so prerendered markup is the same everywhere.
export default function More({ label = 'Read more', lessLabel = 'Show less', className = '', children }) {
    const [open, setOpen] = useState(false);
    const id = useId();
    return (
        <div className={`more${open ? ' is-open' : ''} ${className}`.trim()}>
            <div className="more__body" id={id}>{children}</div>
            <button
                type="button"
                className="more__toggle"
                aria-expanded={open}
                aria-controls={id}
                onClick={() => setOpen((o) => !o)}
            >
                {open ? lessLabel : label} <span aria-hidden="true">{open ? '↑' : '↓'}</span>
            </button>
        </div>
    );
}
