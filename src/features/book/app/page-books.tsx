import { getUiState } from '@bearstudio/ui-state';
import { useInfiniteQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { css } from 'styled-system/css';

import { orpc } from '~/lib/orpc/client';

import { PageError } from '~/components/errors/page-error';
import { Button } from '~/components/ui/button';

import { BookCover } from '~/features/book/book-cover';
import {
  PageLayout,
  PageLayoutContent,
  PageLayoutTopBar,
  PageLayoutTopBarTitle,
} from '~/layout/app/page-layout';

export const PageBooks = () => {
  const { t } = useTranslation(['book']);
  const booksQuery = useInfiniteQuery(
    orpc.book.getAll.infiniteOptions({
      input: (cursor: string | undefined) => ({
        cursor,
      }),
      initialPageParam: undefined,
      maxPages: 10,
      getNextPageParam: (lastPage) => lastPage.nextCursor,
    })
  );

  const ui = getUiState((set) => {
    if (booksQuery.status === 'pending') return set('pending');
    if (booksQuery.status === 'error') return set('error');

    const items = booksQuery.data?.pages.flatMap((p) => p.items) ?? [];
    if (!items.length) return set('empty');
    return set('default', { items });
  });

  return (
    <PageLayout>
      <PageLayoutTopBar>
        <PageLayoutTopBarTitle>
          {t('book:app.list.title')}
        </PageLayoutTopBarTitle>
      </PageLayoutTopBar>
      <PageLayoutContent>
        {ui
          .match('pending', () => (
            <div
              className={css({
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '4',
                sm: { gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' },
              })}
            >
              {Array.from({ length: 8 }).map((_, index) => (
                <BookCover
                  // eslint-disable-next-line @eslint-react/no-array-index-key
                  key={index}
                  book={{}}
                  className={css({ animation: 'pulse', opacity: '0.1' })}
                />
              ))}
            </div>
          ))
          .match('error', () => <PageError type="unknown-server-error" />)
          .match('empty', () => (
            <div
              className={css({
                display: 'flex',
                flex: '1',
                textStyle: 'sm',
                color: 'fg.muted',
              })}
            >
              {t('book:common.notFound')}
            </div>
          ))
          .match('default', ({ items }) => (
            <div
              className={css({
                display: 'flex',
                flexDirection: 'column',
                gap: '4',
                pb: '20',
              })}
            >
              <div
                className={css({
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '4',
                  sm: { gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' },
                })}
              >
                {items.map((item) => (
                  <Link
                    key={item.id}
                    to="/app/books/$id"
                    params={{ id: item.id }}
                    className={css({ cursor: 'pointer' })}
                  >
                    <BookCover
                      book={item}
                      className={css({
                        transition: 'all',
                        transitionDuration: '500ms',
                        _groupHover: { translateY: '-2', rotate: '1deg' },
                      })}
                    />
                  </Link>
                ))}
                {booksQuery.isFetchingNextPage &&
                  Array.from({ length: 4 }).map((_, index) => (
                    <BookCover
                      // eslint-disable-next-line @eslint-react/no-array-index-key
                      key={index}
                      book={{}}
                      className={css({ animation: 'pulse', opacity: '0.1' })}
                    />
                  ))}
              </div>

              {booksQuery.hasNextPage && (
                <Button
                  variant="plain"
                  onClick={() => booksQuery.fetchNextPage()}
                  loading={booksQuery.isFetchingNextPage}
                >
                  {t('book:common.loadMore')}
                </Button>
              )}
            </div>
          ))
          .exhaustive()}
      </PageLayoutContent>
    </PageLayout>
  );
};
