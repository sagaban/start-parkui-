import { getUiState } from '@bearstudio/ui-state';
import { ORPCError } from '@orpc/client';
import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import dayjs from 'dayjs';
import { AlertCircleIcon, PencilLineIcon, Trash2Icon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { orpc } from '~/lib/orpc/client';
import { useNavigateBack } from '~/hooks/use-navigate-back';

import { BackButton } from '~/components/back-button';
import { PageError } from '~/components/errors/page-error';
import * as Avatar from '~/components/ui/avatar';
import { Badge } from '~/components/ui/badge';
import { Button } from '~/components/ui/button';
import * as Card from '~/components/ui/card';
import { ConfirmResponsiveDrawer } from '~/components/ui/confirm-responsive-drawer';
import {
  DataList,
  DataListCell,
  DataListEmptyState,
  DataListErrorState,
  DataListLoadingState,
  DataListRow,
  DataListText,
} from '~/components/ui/datalist';
import { ResponsiveIconButton } from '~/components/ui/responsive-icon-button';
import { Skeleton } from '~/components/ui/skeleton';
import { Spinner } from '~/components/ui/spinner';

import { css } from 'styled-system/css';

import { authClient } from '~/features/auth/client';
import { WithPermissions } from '~/features/auth/with-permission';
import {
  PageLayout,
  PageLayoutContent,
  PageLayoutTopBar,
  PageLayoutTopBarTitle,
} from '~/layout/manager/page-layout';

export const PageUser = (props: { params: { id: string } }) => {
  const queryClient = useQueryClient();
  const { navigateBack } = useNavigateBack();
  const session = authClient.useSession();
  const { t } = useTranslation(['user']);
  const userQuery = useQuery(
    orpc.user.getById.queryOptions({
      input: { id: props.params.id },
    })
  );

  const deleteUser = async () => {
    try {
      await orpc.user.deleteById.call({ id: props.params.id });
      await Promise.all([
        // Invalidate users list
        queryClient.invalidateQueries({
          queryKey: orpc.user.getAll.key(),
          type: 'all',
        }),
        // Remove user from cache
        queryClient.removeQueries({
          queryKey: orpc.user.getById.key({ input: { id: props.params.id } }),
        }),
      ]);

      toast.success(t('user:manager.detail.userDeleted'));

      // Redirect
      navigateBack();
    } catch {
      toast.error(t('user:manager.detail.deleteError'));
    }
  };

  const ui = getUiState((set) => {
    if (userQuery.status === 'pending') return set('pending');
    if (
      userQuery.status === 'error' &&
      userQuery.error instanceof ORPCError &&
      userQuery.error.code === 'NOT_FOUND'
    )
      return set('not-found');
    if (userQuery.status === 'error') return set('error');

    return set('default', { user: userQuery.data });
  });

  return (
    <PageLayout>
      <PageLayoutTopBar
        startActions={<BackButton />}
        endActions={
          <>
            {session.data?.user.id !== props.params.id && (
              <WithPermissions
                permissions={[
                  {
                    user: ['delete'],
                  },
                ]}
              >
                <ConfirmResponsiveDrawer
                  onConfirm={() => deleteUser()}
                  title={t('user:manager.detail.confirmDeleteTitle', {
                    user: userQuery.data?.name ?? userQuery.data?.email ?? '--',
                  })}
                  description={t(
                    'user:manager.detail.confirmDeleteDescription'
                  )}
                  confirmText={t('user:manager.detail.deleteButton.label')}
                  confirmVariant="solid"
                  confirmColorPalette="red"
                >
                  <ResponsiveIconButton
                    variant="plain"
                    label={t('user:manager.detail.deleteButton.label')}
                    size="sm"
                  >
                    <Trash2Icon />
                  </ResponsiveIconButton>
                </ConfirmResponsiveDrawer>
              </WithPermissions>
            )}
          </>
        }
      >
        <PageLayoutTopBarTitle>
          {ui
            .match('pending', () => (
              <Skeleton className={css({ h: '4', w: '48' })} />
            ))
            .match(['not-found', 'error'], () => (
              <AlertCircleIcon
                className={css({ w: '4', h: '4', color: 'fg.muted' })}
              />
            ))
            .match('default', ({ user }) => <>{user.name || user.email}</>)
            .exhaustive()}
        </PageLayoutTopBarTitle>
      </PageLayoutTopBar>
      <PageLayoutContent>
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
          .match('not-found', () => <PageError type="404" />)
          .match('error', () => <PageError type="unknown-server-error" />)
          .match('default', ({ user }) => (
            <div
              className={css({
                display: 'flex',
                flexDirection: 'column',
                gap: '4',
                xl: { flexDirection: 'row', alignItems: 'flex-start' },
              })}
            >
              <Card.Root className={css({ position: 'relative', flex: '1' })}>
                <Card.Header>
                  <div
                    className={css({
                      display: 'flex',
                      alignItems: 'center',
                      gap: '3',
                    })}
                  >
                    <Avatar.Root>
                      <Avatar.Image
                        src={user.image ?? undefined}
                        alt={user.name ?? ''}
                      />
                      <Avatar.Fallback name={user.name ?? ''} />
                    </Avatar.Root>
                    <div
                      className={css({
                        display: 'flex',
                        flex: '1',
                        flexDirection: 'column',
                        gap: '0.5',
                      })}
                    >
                      <Card.Title>
                        {user.name || (
                          <span
                            className={css({
                              textStyle: 'xs',
                              color: 'fg.muted',
                            })}
                          >
                            {t('user:common.name.notAvailable')}
                          </span>
                        )}
                      </Card.Title>
                      <Card.Description>{user.email}</Card.Description>
                    </div>
                    <WithPermissions permissions={[{ user: ['set-role'] }]}>
                      <Link
                        to="/manager/users/$id/update"
                        params={props.params}
                        className={css({ m: '-2', alignSelf: 'flex-start' })}
                      >
                        <Button size="xs" variant="plain" asChild>
                          <span>
                            <PencilLineIcon />
                            <span className={css({ srOnly: true })}>
                              {t('user:manager.detail.editUser')}
                            </span>
                          </span>
                        </Button>
                        <span
                          className={css({ position: 'absolute', inset: '0' })}
                        />
                      </Link>
                    </WithPermissions>
                  </div>
                </Card.Header>
                <Card.Body
                  className={css({
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4',
                  })}
                >
                  <div
                    className={css({
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4',
                    })}
                  >
                    <Badge
                      variant={user.role === 'admin' ? 'solid' : 'outline'}
                    >
                      {user.role ?? '-'}
                    </Badge>
                    <p className={css({ textStyle: 'sm', color: 'fg.muted' })}>
                      {user.onboardedAt ? (
                        <>
                          {t('user:common.onboardingStatus.onboardedAt', {
                            time: dayjs(user.onboardedAt).format(
                              'DD/MM/YYYY [at] HH:mm'
                            ),
                          })}
                        </>
                      ) : (
                        <>{t('user:common.onboardingStatus.notOnboarded')}</>
                      )}
                    </p>
                  </div>
                </Card.Body>
              </Card.Root>

              <div
                className={css({
                  display: 'flex',
                  minW: '0',
                  flex: '2',
                  flexDirection: 'column',
                })}
              >
                <WithPermissions permissions={[{ session: ['list'] }]}>
                  <UserSessions userId={props.params.id} />
                </WithPermissions>
              </div>
            </div>
          ))
          .exhaustive()}
      </PageLayoutContent>
    </PageLayout>
  );
};

const UserSessions = (props: { userId: string }) => {
  const { t } = useTranslation(['user']);
  const sessionsQuery = useInfiniteQuery(
    orpc.user.getUserSessions.infiniteOptions({
      input: (cursor: string | undefined) => ({
        userId: props.userId,
        cursor,
        limit: 5,
      }),
      maxPages: 10,
      initialPageParam: undefined,
      getNextPageParam: (lastPage) => lastPage.nextCursor,
    })
  );

  const ui = getUiState((set) => {
    if (sessionsQuery.status === 'pending') return set('pending');
    if (sessionsQuery.status === 'error') return set('error');

    const items = sessionsQuery.data?.pages.flatMap((p) => p.items) ?? [];
    if (!items.length) return set('empty');
    return set('default', {
      items,
    });
  });

  return (
    <WithPermissions permissions={[{ session: ['list'] }]}>
      <DataList>
        <DataListRow>
          <DataListCell>
            <h2 className={css({ textStyle: 'sm', fontWeight: 'medium' })}>
              {t('user:manager.detail.userSessions')}
            </h2>
          </DataListCell>

          <WithPermissions permissions={[{ session: ['revoke'] }]}>
            <DataListCell className={css({ flex: 'none' })}>
              {ui.when('default', () => (
                <RevokeAllSessionsButton userId={props.userId} />
              ))}
            </DataListCell>
          </WithPermissions>
        </DataListRow>
        {ui
          .match('pending', () => <DataListLoadingState />)
          .match('error', () => (
            <DataListErrorState retry={() => sessionsQuery.refetch()} />
          ))
          .match('empty', () => (
            <DataListEmptyState className={css({ minH: '20' })}>
              {t('user:manager.detail.noSessions')}
            </DataListEmptyState>
          ))
          .match('default', ({ items }) => (
            <>
              {items.map((item) => (
                <DataListRow
                  key={item.id}
                  className={css({
                    mdDown: {
                      flexDirection: 'column',
                      py: '2',
                      '& > div': { py: '1' },
                    },
                  })}
                >
                  <DataListCell>
                    <DataListText>
                      {t('user:manager.detail.session', { token: item.token })}
                    </DataListText>
                  </DataListCell>
                  <DataListCell>
                    <DataListText className={css({ color: 'fg.muted' })}>
                      {t('user:manager.detail.sessionUpdated', {
                        time: dayjs(item.updatedAt).fromNow(),
                      })}
                    </DataListText>
                  </DataListCell>
                  <DataListCell>
                    <DataListText className={css({ color: 'fg.muted' })}>
                      {t('user:manager.detail.sessionExpires', {
                        time: dayjs().to(item.expiresAt),
                      })}
                    </DataListText>
                  </DataListCell>
                  <WithPermissions permissions={[{ session: ['revoke'] }]}>
                    <DataListCell className={css({ flex: 'none' })}>
                      <RevokeSessionButton
                        userId={props.userId}
                        sessionToken={item.token}
                      />
                    </DataListCell>
                  </WithPermissions>
                </DataListRow>
              ))}
              <DataListRow>
                <DataListCell className={css({ flex: 'none' })}>
                  <Button
                    size="xs"
                    variant="outline"
                    disabled={!sessionsQuery.hasNextPage}
                    onClick={() => sessionsQuery.fetchNextPage()}
                    loading={sessionsQuery.isFetchingNextPage}
                  >
                    {t('user:manager.list.loadMore')}
                  </Button>
                </DataListCell>
                <DataListCell>
                  <DataListText
                    className={css({ textStyle: 'xs', color: 'fg.muted' })}
                  >
                    {t('user:manager.list.showing', {
                      count: items.length,
                      total: sessionsQuery.data?.pages[0]?.total,
                    })}
                  </DataListText>
                </DataListCell>
              </DataListRow>
            </>
          ))
          .exhaustive()}
      </DataList>
    </WithPermissions>
  );
};

const RevokeAllSessionsButton = (props: { userId: string }) => {
  const queryClient = useQueryClient();
  const currentSession = authClient.useSession();
  const { t } = useTranslation(['user']);
  const revokeAllSessions = useMutation(
    orpc.user.revokeUserSessions.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: orpc.user.getUserSessions.key({
            input: { userId: props.userId },
            type: 'infinite',
          }),
        });
      },
      onError: () => {
        toast.error(t('user:manager.detail.revokeAllError'));
      },
    })
  );

  return (
    <Button
      size="xs"
      variant="outline"
      disabled={currentSession.data?.user.id === props.userId}
      loading={revokeAllSessions.isPending}
      onClick={() => {
        revokeAllSessions.mutate({
          id: props.userId,
        });
      }}
    >
      {t('user:manager.detail.revokeAllSessions')}
    </Button>
  );
};

const RevokeSessionButton = (props: {
  userId: string;
  sessionToken: string;
}) => {
  const queryClient = useQueryClient();
  const currentSession = authClient.useSession();
  const { t } = useTranslation(['user']);
  const revokeSession = useMutation(
    orpc.user.revokeUserSession.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: orpc.user.getUserSessions.key({
            input: { userId: props.userId },
            type: 'infinite',
          }),
        });
      },
      onError: () => {
        toast.error(t('user:manager.detail.revokeError'));
      },
    })
  );
  return (
    <Button
      size="xs"
      variant="outline"
      disabled={currentSession.data?.session.token === props.sessionToken}
      loading={revokeSession.isPending}
      onClick={() => {
        revokeSession.mutate({
          id: props.userId,
          sessionToken: props.sessionToken,
        });
      }}
    >
      {t('user:manager.detail.revokeSession')}
    </Button>
  );
};
