const Footer = () => {
    // Note: Image paths reference files in the public/icons folder
    return (
        <footer id="contact">
            <div className="container">
                <h3>Get in Touch</h3>
                <p>igbemisola53@gmail.com</p>
                <ul className="social-icons">
                    <li>
                        <a href="https://linkedin.com/in/diawhiz" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                            <img src="/icons/linkedin.png" alt="LinkedIn" loading="lazy" />
                        </a>
                    </li>
                    <li>
                        <a href="https://github.com/diawhiz" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
                            <img src="/icons/github.png" alt="GitHub" loading="lazy" />
                        </a>
                    </li>
                    <li>
                        <a href="https://x.com/diawhiz" aria-label="X" target="_blank" rel="noopener noreferrer">
                            <img src="/icons/x.png" alt="X.com" loading="lazy" />
                        </a>
                    </li>
                </ul>
                <p style={{ marginTop: '1.5rem', fontSize: '0.8rem', color: '#6B7280' }}>
                    &copy; {new Date().getFullYear()} Ariyo Israel Gbemisola. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;