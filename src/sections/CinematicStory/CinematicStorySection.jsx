import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cinematicStoryStages } from '../../data/cinematicStoryData';
import { assetPath } from '../../utils/assetPath';

gsap.registerPlugin(ScrollTrigger);

export function CinematicStorySection() {
  const sectionRef = useRef(null);
  const stageRefs = useRef([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const compactLayout = window.matchMedia('(max-width: 767px)').matches;

    if (reducedMotion || compactLayout) {
      section.dataset.motionMode = 'static';
      return undefined;
    }

    section.dataset.motionMode = 'scrub';

    const ctx = gsap.context(() => {
      const stages = stageRefs.current.filter(Boolean);

      if (stages[0]) {
        gsap.set(stages[0], { autoAlpha: 1, y: 0 });
      }
      if (stages.length > 1) {
        gsap.set(stages.slice(1), { autoAlpha: 0, y: 24 });
      }

      const timeline = gsap.timeline({
        defaults: { ease: 'power1.out' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(window.innerHeight * 2.2, 1400)}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 0.15,
          invalidateOnRefresh: true,
        },
      });

      stages.forEach((stage, index) => {
        if (index > 0) {
          timeline.to(stages[index - 1], { autoAlpha: 0, y: -20, duration: 0.2 }, `+=${0.12 * index}`);
          timeline.to(stage, { autoAlpha: 1, y: 0, duration: 0.25 }, '<+=0.04');
        }
      });

      if (coarsePointer) section.dataset.pointerMode = 'coarse';
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="cinematic-story"
      id="cinematic-story"
      aria-labelledby="cinematic-story-title"
      data-motion-mode="static"
    >
      <div className="cinematic-story-media" aria-hidden="true">
        <img
          className="cinematic-story-video"
          src={assetPath('/assets/images/developer-workspace.jpg')}
          alt=""
          loading="lazy"
          decoding="async"
          aria-hidden="true"
        />
        <div className="cinematic-story-vignette" />
      </div>

      <div className="cinematic-story-inner container">
        <div className="cinematic-story-intro">
          <span className="section-eyebrow">// THE WORK, IN MOTION</span>
          <h2 id="cinematic-story-title">A builder&rsquo;s journey, told in three shifts.</h2>
          <span className="cinematic-story-scroll-hint">Scroll to move through the story <span aria-hidden="true">↓</span></span>
        </div>

        <div className="cinematic-story-stages">
          {cinematicStoryStages.map((stage, index) => (
            <article
              key={stage.id}
              ref={(node) => { stageRefs.current[index] = node; }}
              className={`cinematic-story-stage cinematic-story-stage-${index + 1}`}
            >
              <span className="cinematic-story-index">{stage.number}</span>
              <span className="cinematic-story-label">{stage.label}</span>
              <h3>{stage.title}</h3>
              <p>{stage.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
