import { Activity, ReactNode } from 'react';
import { css } from 'styled-system/css';

import { PageError } from '~/components/errors/page-error';
import { Spinner } from '~/components/ui/spinner';

import { authClient } from '~/features/auth/client';
import { useRedirectAfterLogin } from '~/features/auth/utils';

export const GuardPublicOnly = ({ children }: { children?: ReactNode }) => {
  const session = authClient.useSession();
  useRedirectAfterLogin();

  if (session.error && session.error.status > 0) {
    return <PageError type="unknown-auth-error" />;
  }

  return (
    <>
      {session.isPending && (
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
      )}
      <Activity mode={session.isPending ? 'hidden' : 'visible'}>
        {children}
      </Activity>
    </>
  );
};
