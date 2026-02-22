import { css } from 'styled-system/css';

export const DemoMarketingBento = () => {
  return (
    <div
      className={css({
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        gap: '2',
        sm: { gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' },
      })}
    >
      <div
        className={css({
          gridRow: 'span 2',
          aspectRatio: '0.7',
          overflow: 'hidden',
          borderRadius: 'md',
          bg: 'rgba(0,0,0,0.2)',
        })}
      >
        <a
          href="https://bear.studio/assets-start-ui-bento-01"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://raw.githubusercontent.com/BearStudio/assets/main/start-ui/marketing-bento-01.jpg"
            alt="Marketing content. Follow link for more info"
            className={css({ h: 'full', w: 'full', objectFit: 'cover' })}
          />
        </a>
      </div>

      <div
        className={css({
          aspectRatio: '1.45',
          overflow: 'hidden',
          borderRadius: 'md',
          bg: 'rgba(0,0,0,0.2)',
        })}
      >
        <a
          href="https://bear.studio/assets-start-ui-bento-02"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://raw.githubusercontent.com/BearStudio/assets/main/start-ui/marketing-bento-02.jpg"
            alt="Marketing content. Follow link for more info"
            className={css({ h: 'full', w: 'full', objectFit: 'cover' })}
          />
        </a>
      </div>

      <div
        className={css({
          gridRow: 'span 2',
          aspectRatio: '0.7',
          overflow: 'hidden',
          borderRadius: 'md',
          bg: 'rgba(0,0,0,0.2)',
        })}
      >
        <a
          href="https://bear.studio/assets-start-ui-bento-03"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://raw.githubusercontent.com/BearStudio/assets/main/start-ui/marketing-bento-03.jpg"
            alt="Marketing content. Follow link for more info"
            className={css({ h: 'full', w: 'full', objectFit: 'cover' })}
          />
        </a>
      </div>

      <div
        className={css({
          aspectRatio: '1.45',
          overflow: 'hidden',
          borderRadius: 'md',
          bg: 'rgba(0,0,0,0.2)',
        })}
      >
        <a
          href="https://bear.studio/assets-start-ui-bento-04"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="https://raw.githubusercontent.com/BearStudio/assets/main/start-ui/marketing-bento-04.jpg"
            alt="Marketing content. Follow link for more info"
            className={css({ h: 'full', w: 'full', objectFit: 'cover' })}
          />
        </a>
      </div>

      <p
        className={css({
          gridColumn: '1 / -1',
          textAlign: 'center',
          textStyle: 'xs',
          textWrap: 'balance',
          color: 'fg.muted',
        })}
      >
        Shameless plug 😅 Remember that 🚀 Start UI is free and Open Source 😉
      </p>
    </div>
  );
};
