import { getUiState } from '@bearstudio/ui-state';
import { ORPCError } from '@orpc/client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { AlertCircleIcon, PencilLineIcon, Trash2Icon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

import { orpc } from '~/lib/orpc/client';
import { useNavigateBack } from '~/hooks/use-navigate-back';

import { BackButton } from '~/components/back-button';
import { PageError } from '~/components/errors/page-error';
import { ButtonLink } from '~/components/ui/button-link';
import * as Card from '~/components/ui/card';
import { ConfirmResponsiveDrawer } from '~/components/ui/confirm-responsive-drawer';
import { ResponsiveIconButton } from '~/components/ui/responsive-icon-button';
import { Skeleton } from '~/components/ui/skeleton';
import { Spinner } from '~/components/ui/spinner';

import { css } from 'styled-system/css';

import { WithPermissions } from '~/features/auth/with-permission';
import { BookCover } from '~/features/book/book-cover';
import {
  PageLayout,
  PageLayoutContent,
  PageLayoutTopBar,
  PageLayoutTopBarTitle,
} from '~/layout/manager/page-layout';

export const PageBook = (props: { params: { id: string } }) => {
  const { t } = useTranslation(['book']);
  const queryClient = useQueryClient();
  const { navigateBack } = useNavigateBack();
  const bookQuery = useQuery(
    orpc.book.getById.queryOptions({ input: { id: props.params.id } })
  );

  const ui = getUiState((set) => {
    if (bookQuery.status === 'pending') return set('pending');
    if (
      bookQuery.status === 'error' &&
      bookQuery.error instanceof ORPCError &&
      bookQuery.error.code === 'NOT_FOUND'
    )
      return set('not-found');
    if (bookQuery.status === 'error') return set('error');
    return set('default', { book: bookQuery.data });
  });

  const deleteBook = async () => {
    try {
      await orpc.book.deleteById.call({ id: props.params.id });
      await Promise.all([
        // Invalidate books list
        queryClient.invalidateQueries({
          queryKey: orpc.book.getAll.key(),
          type: 'all',
        }),
        // Remove user from cache
        queryClient.removeQueries({
          queryKey: orpc.book.getById.key({ input: { id: props.params.id } }),
        }),
      ]);

      toast.success(t('book:manager.detail.deleted'));

      // Redirect
      navigateBack();
    } catch {
      toast.error(t('book:manager.detail.deleteError'));
    }
  };

  return (
    <PageLayout>
      <PageLayoutTopBar
        startActions={<BackButton />}
        endActions={
          <>
            <WithPermissions
              permissions={[
                {
                  book: ['delete'],
                },
              ]}
            >
              <ConfirmResponsiveDrawer
                onConfirm={() => deleteBook()}
                title={t('book:manager.detail.confirmDeleteTitle', {
                  title: bookQuery.data?.title ?? '--',
                })}
                description={t('book:manager.detail.confirmDeleteDescription')}
                confirmText={t('book:manager.detail.deleteButton.label')}
                confirmVariant="solid"
                confirmColorPalette="red"
              >
                <ResponsiveIconButton
                  variant="plain"
                  label={t('book:manager.detail.deleteButton.label')}
                  size="sm"
                >
                  <Trash2Icon />
                </ResponsiveIconButton>
              </ConfirmResponsiveDrawer>
            </WithPermissions>
            <ButtonLink
              size="sm"
              variant="outline"
              to="/manager/books/$id/update"
              params={{ id: props.params.id }}
            >
              <PencilLineIcon />
              {t('book:manager.detail.editButton.label')}
            </ButtonLink>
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
            .match('default', ({ book }) => (
              <>
                {book.title} - {book.author}
              </>
            ))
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
          .match('default', ({ book }) => (
            <div
              className={css({
                display: 'flex',
                flexDirection: 'column',
                gap: '4',
                sm: { flexDirection: 'row' },
              })}
            >
              <div className={css({ flex: '2' })}>
                <Card.Root className={css({ py: '1' })}>
                  <Card.Body>
                    <dl
                      className={css({
                        display: 'flex',
                        flexDirection: 'column',
                        divideY: '1px',
                        textStyle: 'sm',
                      })}
                    >
                      <div
                        className={css({ display: 'flex', gap: '4', py: '3' })}
                      >
                        <dt
                          className={css({
                            w: '24',
                            flex: 'none',
                            fontWeight: 'medium',
                            color: 'fg.muted',
                          })}
                        >
                          {t('book:common.title.label')}
                        </dt>
                        <dd className={css({ flex: '1' })}>{book.title}</dd>
                      </div>
                      <div
                        className={css({ display: 'flex', gap: '4', py: '3' })}
                      >
                        <dt
                          className={css({
                            w: '24',
                            flex: 'none',
                            fontWeight: 'medium',
                            color: 'fg.muted',
                          })}
                        >
                          {t('book:common.author.label')}
                        </dt>
                        <dd className={css({ flex: '1' })}>{book.author}</dd>
                      </div>
                      <div
                        className={css({ display: 'flex', gap: '4', py: '3' })}
                      >
                        <dt
                          className={css({
                            w: '24',
                            flex: 'none',
                            fontWeight: 'medium',
                            color: 'fg.muted',
                          })}
                        >
                          {t('book:common.genre.label')}
                        </dt>
                        <dd className={css({ flex: '1' })}>
                          {book.genre?.name}
                        </dd>
                      </div>
                      <div
                        className={css({ display: 'flex', gap: '4', py: '3' })}
                      >
                        <dt
                          className={css({
                            w: '24',
                            flex: 'none',
                            fontWeight: 'medium',
                            color: 'fg.muted',
                          })}
                        >
                          {t('book:common.publisher.label')}
                        </dt>
                        <dd className={css({ flex: '1' })}>{book.publisher}</dd>
                      </div>
                    </dl>
                  </Card.Body>
                </Card.Root>
              </div>
              <div
                aria-hidden
                className={css({
                  mx: 'auto',
                  w: 'full',
                  maxW: '64',
                  minW: '48',
                  flex: '1',
                })}
              >
                <BookCover book={book} />
              </div>
            </div>
          ))
          .exhaustive()}
      </PageLayoutContent>
    </PageLayout>
  );
};
