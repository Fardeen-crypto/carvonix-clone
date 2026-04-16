import React from 'react'
import styles from '../typography/Typography.module.css';

const Typography = ({ variant = 'p', children, className = '', ...props }) => {
    const TagName = variant;

    const variantClass = styles[variant] || styles.text;

    const combinedClassName = `${variantClass} ${className}`.trim();

    return (
        <TagName className={combinedClassName} {...props}>
            {children}
        </TagName>
    );
};

export default Typography;