import { css } from 'styled-system/css';

import { envClient } from '~/env/client';

export const getEnvHintTitlePrefix = () => {
  if (envClient.VITE_ENV_EMOJI) return `${envClient.VITE_ENV_EMOJI} `;
  if (envClient.VITE_ENV_NAME) return `[${envClient.VITE_ENV_NAME}] `;
  return '';
};

export const EnvHint = () => {
  if (!envClient.VITE_ENV_NAME) {
    return null;
  }

  return (
    <div
      className={css({
        pointerEvents: 'none',
        position: 'fixed',
        inset: '0',
        zIndex: '9999',
        borderTopWidth: '4px',
      })}
      style={{ borderColor: envClient.VITE_ENV_COLOR }}
    >
      <p
        className={css({
          position: 'fixed',
          top: '0',
          left: '4',
          borderBottomRadius: 'xs',
          px: '1',
          fontSize: '[0.6rem]',
          fontWeight: 'bold',
          color: 'black',
          textTransform: 'uppercase',
        })}
        style={{
          background: envClient.VITE_ENV_COLOR,
        }}
      >
        {envClient.VITE_ENV_NAME}
      </p>
    </div>
  );
};
