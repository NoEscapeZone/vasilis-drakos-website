'use client'

import { useState } from 'react'
import { Icon } from './icon'
import { useLang } from './lang'

const src =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193946.0304603417!2d22.81232491640625!3d40.6389146!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14a838f41428e0ed%3A0x9bae715b8d574a9!2sThessaloniki!5e0!3m2!1sen!2sgr!4v1715850000000!5m2!1sen!2sgr'

export function MapEmbed() {
  const { t } = useLang()
  const [loaded, setLoaded] = useState(false)
  return (
    <div className="map-wrap">
      {loaded ? (
        <iframe title="Map of Thessaloniki" allowFullScreen referrerPolicy="no-referrer-when-downgrade" src={src} />
      ) : (
        <button type="button" className="map-facade" onClick={() => setLoaded(true)}>
          <Icon c="fa-location-dot grad-text" className="map-pin" />
          <strong>{t({ en: 'Thessaloniki, Greece', el: 'Θεσσαλονίκη, Ελλάδα' })}</strong>
          <span>{t({ en: 'Tap to load the map', el: 'Πάτα για φόρτωση χάρτη' })}</span>
        </button>
      )}
    </div>
  )
}
