import React from 'react';
import { Link as LinkModel } from '../../models';
import { FaExternalLinkAlt } from 'react-icons/fa';
import Link from 'next/link';
import { getHalfmoon } from '../../lib/halfmoon';

interface GenericLinkProps {
    link: LinkModel;
    className?: string;
    disableToggleSidebar?: boolean;
    disableToggleDropdown?: boolean;
}

export const GenericLink = ({
    link,
    className,
    disableToggleSidebar,
    disableToggleDropdown,
}: GenericLinkProps) => {
    const handleClick = () => {
        getHalfmoon().then((halfmoon) => {
            if (!disableToggleDropdown) {
                halfmoon.deactivateAllDropdownToggles();
            }
            if (!disableToggleSidebar) {
                halfmoon.toggleSidebar();
            }
        });
    };

    return link.href.startsWith('/') ? (
        <Link
            href={link.href}
            onClick={handleClick}
            className={className ?? ''}
        >
            {link.title}
        </Link>
    ) : (
        <a
            className={`d-flex flex-row flex-justify-center flex-align-baseline ${
                className ?? ''
            }`}
            href={link.href}
            target={link.target ?? '_blank'}
            rel={!link.target || link.target === '_blank' ? 'noreferrer' : ''}
            onClick={handleClick}
        >
            {link.icon && <span className="mr-5">{link.icon} </span>}
            <span className="mr-5">{link.title}</span>
            {(!link.target || link.target !== '_self') && (
                <span>
                    <FaExternalLinkAlt />
                </span>
            )}
        </a>
    );
};
