import React from 'react';
import Link from 'next/link';
import { Card } from '../Layouts/Card';
import { Content } from '../Layouts/Content';
import { appModules } from '../../appModules';

import './style.css';

export const aboutTitle = 'About';

export const About = () => {
    return (
        <React.Fragment>
            <Content title={aboutTitle}>
                <p>Prodvides some apps</p>
                <div className="container-fluid">
                    <h3>PWA apps</h3>
                    <div className="row">
                        {appModules.map((app) => (
                            <div
                                key={app.title}
                                className="col-sm-6 col-md-5 col-lg-4"
                            >
                                <Card
                                    title={app.title}
                                    footer={
                                        app.linkTo && (
                                            <Link
                                                href={app.linkTo}
                                                className="btn"
                                            >
                                                Navigate to app
                                            </Link>
                                        )
                                    }
                                >
                                    <p className="description">
                                        {app.description}
                                    </p>
                                </Card>
                            </div>
                        ))}
                    </div>
                </div>
            </Content>
        </React.Fragment>
    );
};
