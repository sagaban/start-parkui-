import { getUiState } from '@bearstudio/ui-state';
import { useQuery } from '@tanstack/react-query';
import { css } from 'styled-system/css';

import { orpc } from '~/lib/orpc/client';

import { PageError } from '~/components/errors/page-error';
import { Spinner } from '~/components/ui/spinner';

export function MailDevDevtoolPanel() {
  const devtoolsQuery = useQuery(orpc.config.devtools.queryOptions());

  const ui = getUiState((set) => {
    if (devtoolsQuery.status === 'pending') return set('pending');
    if (devtoolsQuery.status === 'error') return set('error');
    if (!devtoolsQuery.data.maildevIframeSrc) return set('unavailable');
    return set('default', {
      maildevIframeSrc: devtoolsQuery.data.maildevIframeSrc,
    });
  });

  return (
    <div
      className={css({
        display: 'flex',
        h: 'full',
        flex: '1',
        flexDirection: 'column',
      })}
    >
      {ui
        .match('pending', () => (
          <div
            className={css({
              display: 'flex',
              flex: '1',
              alignItems: 'center',
              justifyContent: 'center',
            })}
          >
            <Spinner />
          </div>
        ))
        .match('error', () => <PageError type="unknown">{''}</PageError>)
        .match('unavailable', () => (
          <PageError
            type="unknown"
            errorCode="No URL"
            title="Unavailable"
            message="No maildev url available"
          >
            {''}
          </PageError>
        ))
        .match('default', (data) => (
          <iframe
            title="MailDev"
            className={css({ h: 'full', w: 'full' })}
            src={data.maildevIframeSrc}
            // eslint-disable-next-line @eslint-react/dom/no-unsafe-iframe-sandbox
            sandbox="allow-same-origin allow-scripts"
          />
        ))
        .exhaustive()}
    </div>
  );
}
