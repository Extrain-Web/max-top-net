"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getData, imgUrl } from '@/lib/api';
import type { Service } from '@/lib/types';
import Reveal from '@/components/site/Reveal';

export default function ServicesOverview() {
  const [items, setItems] = useState<Service[]>([]);
  useEffect(() => {
    getData<Service[]>('/services', []).then(setItems);
  }, []);

  const banners = items.filter((svc) => svc.image);
  if (!banners.length) return null;

  // 1 banner -> one wide, 2 -> two per row, 3+ -> three per row (see .svc-banners)
  const cols = Math.min(banners.length, 3);

  return (
    <section className="section svc-section">
      <div className="container">
        <div className={`svc-banners cols-${cols}`}>
          {banners.map((svc, i) => {
            const src = imgUrl(svc.image);
            const card = (
              <>
                <div className="svc-banner-media">
                  {/* blurred copy fills the sides when the image is not 16:9, so nothing gets cropped */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="svc-banner-bg" src={src} alt="" aria-hidden="true" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="svc-banner-img" src={src} alt={svc.title || 'MaxTopNet banner'} />
                  {svc.title && <h3 className="svc-banner-title">{svc.title}</h3>}
                </div>
              </>
            );
            return (
              <Reveal key={svc._id} delay={(i % 3) * 90} className="svc-banner-cell">
                {svc.link ? (
                  <Link href={svc.link} className="svc-banner">{card}</Link>
                ) : (
                  <div className="svc-banner">{card}</div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
