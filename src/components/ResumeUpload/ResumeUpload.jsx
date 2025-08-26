import React, { useState, useEffect } from 'react';
import styles from './ResumeUpload.module.css';

const ResumeUpload = () => {
    const [fileName, setFileName] = useState('');
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFileName(file.name);
        }
    };

    const handleLastStep = () => {
        console.log('返回上一步');
    };

    const handleFinish = () => {
        console.log('完成上传流程');
    };

    return (
        <section className={styles.uploadContainer}>
            <h2 className={styles.title}>上传简历</h2>
            <div className={`${styles.contentWrapper} ${isMobile ? styles.mobileLayout : ''}`}>
                {/* 左侧信息 + 插画 */}
                <div className={styles.leftColumn}>
                    <div className={styles.infoBox}>
                        <h3 className={styles.subTitle}>Finish! Upload Your Resume</h3>
                        <p className={styles.desc}>
                            Upload your resume, the platform will help you parse and optimize,
                            you can also skip this step
                        </p>
                    </div>
                    <div className={styles.illustration}>
                        <img
                            src="../public/image.png" // 替换为实际插画路径
                            alt="illustration"
                        />
                    </div>
                </div>

                {/* 右侧上传区域 */}
                <div className={styles.rightColumn}>
                    <div className={styles.uploadBox}>
                        <h4 className={styles.boxTitle}>Upload file</h4>
                        <label htmlFor="file-upload" className={styles.uploadArea}>
                            <div className={styles.iconWrapper}>
                                <img src="../public/up.png" style={{ width: '58px', height: '39px' }} />
                            </div>
                            <p className={styles.uploadText}>
                                {fileName ? fileName : 'Drag your resume file to this area, or click to select file'}
                            </p>
                            <input
                                type="file"
                                id="file-upload"
                                className={styles.fileInput}
                                onChange={handleFileChange}
                                accept=".pdf,.docx,.doc"
                            />
                        </label>

                        <div className={styles.buttonGroup}>
                            <button type="button" className={styles.btn} onClick={handleLastStep}>
                                Last step
                            </button>
                            <button
                                type="button"
                                className={`${styles.btn} ${styles.primaryBtn}`}
                                onClick={handleFinish}
                            >
                                Finish
                            </button>
                        </div>
                        <div className={styles.progressDots}>
                            <span className={`${styles.dot} ${styles.checked}`}></span>
                            <span className={`${styles.dot} ${styles.checked}`}></span>
                            <span className={`${styles.dot} ${styles['number-three']}`}></span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ResumeUpload;
