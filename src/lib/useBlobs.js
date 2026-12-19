import gsap from 'gsap'

/* Slow-drifting colour blobs that give the white sections a soft, living tint. Call inside gsap.context. */
export function driftBlobs(scope) {
  gsap.utils.toArray('.blob', scope).forEach((b, i) => {
    gsap.to(b, {
      x: `random(-70,70)`, y: `random(-50,50)`, scale: `random(0.9,1.2)`,
      duration: `random(7,12)`, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * 0.4,
    })
  })
}
