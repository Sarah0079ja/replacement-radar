"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import styles from "./vsl.module.css";

export function VslSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const play = useCallback(() => {
    setStarted(true);
    setLoaded(true);
    requestAnimationFrame(() => videoRef.current?.play().catch(() => undefined));
  }, []);

  return (
    <section id="product-demo" className={styles.section} aria-labelledby="product-demo-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>See ResponseHVAC in action</p>
          <h2 id="product-demo-title">Your next HVAC customer starts here.</h2>
          <p className={styles.body}>
            Discover how ResponseHVAC helps you find new HVAC installation opportunities, reach potential customers before your competitors and take control of your business growth. Watch how it works in just 45 seconds.
          </p>
          <div className={styles.ctaGroup}>
            <Link href="/territory" className={styles.cta}>Start Your 5-Day Free Trial <span aria-hidden="true">→</span></Link>
            <p>$99/month after your free trial. Cancel anytime.</p>
          </div>
        </div>

        <div className={styles.videoFrame}>
          {!started && (
            <button type="button" className={styles.playButton} onClick={play} aria-label="Play ResponseHVAC product demonstration video">
              <span className={styles.playIcon} aria-hidden="true" />
              <span className={styles.duration}>0:46</span>
            </button>
          )}
          <video
            ref={videoRef}
            className={styles.video}
            poster="/vsl/responsehvac-vsl-poster.webp"
            controls={started}
            playsInline
            preload="none"
            aria-label="ResponseHVAC product demonstration video"
          >
            {loaded && <source src="/vsl/responsehvac-vsl.mp4" type="video/mp4" />}
            Your browser does not support embedded video. <a href="/vsl/responsehvac-vsl.mp4">Download the video</a> instead.
          </video>
        </div>
      </div>
    </section>
  );
}
