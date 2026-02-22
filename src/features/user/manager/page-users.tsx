import { getUiState } from '@bearstudio/ui-state';
import { useInfiniteQuery } from '@tanstack/react-query';
import { Link, useRouter } from '@tanstack/react-router';
import dayjs from 'dayjs';
import { PlusIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { css, cx } from 'styled-system/css';

import { orpc } from '~/lib/orpc/client';

import * as Avatar from '~/components/ui/avatar';
import { Badge } from '~/components/ui/badge';
import { Button } from '~/components/ui/button';
import {
  DataList,
  DataListCell,
  DataListEmptyState,
  DataListErrorState,
  DataListLoadingState,
  DataListRow,
  DataListRowResults,
  DataListText,
} from '~/components/ui/datalist';
import { ResponsiveIconButtonLink } from '~/components/ui/responsive-icon-button-link';
import { SearchButton } from '~/components/ui/search-button';
import { SearchInput } from '~/components/ui/search-input';

import {
  PageLayout,
  PageLayoutContent,
  PageLayoutTopBar,
  PageLayoutTopBarTitle,
} from '~/layout/manager/page-layout';

export const PageUsers = (props: { search: { searchTerm?: string } }) => {
  const { t } = useTranslation(['user']);
  const router = useRouter();

  const searchInputProps = {
    value: props.search.searchTerm ?? '',
    onChange: (value: string) =>
      router.navigate({
        to: '.',
        search: { searchTerm: value },
        replace: true,
      }),
  };

  const usersQuery = useInfiniteQuery(
    orpc.user.getAll.infiniteOptions({
      input: (cursor: string | undefined) => ({
        searchTerm: props.search.searchTerm,
        cursor,
      }),
      initialPageParam: undefined,
      maxPages: 10,
      getNextPageParam: (lastPage) => lastPage.nextCursor,
    })
  );

  const ui = getUiState((set) => {
    if (usersQuery.status === 'pending') return set('pending');
    if (usersQuery.status === 'error') return set('error');
    const searchTerm = props.search.searchTerm;
    const items = usersQuery.data?.pages.flatMap((p) => p.items) ?? [];
    if (!items.length && searchTerm) {
      return set('empty-search', { searchTerm });
    }
    if (!items.length) return set('empty');
    return set('default', {
      items,
      searchTerm,
      total: usersQuery.data.pages[0]?.total ?? 0,
    });
  });

  return (
    <PageLayout>
      <PageLayoutTopBar
        endActions={
          <ResponsiveIconButtonLink
            label={t('user:manager.list.newButton')}
            variant="outline"
            size="sm"
            to="/manager/users/new"
          >
            <PlusIcon />
          </ResponsiveIconButtonLink>
        }
      >
        <PageLayoutTopBarTitle>
          {t('user:manager.list.title')}
        </PageLayoutTopBarTitle>
        <SearchButton
          {...searchInputProps}
          className={css({ mx: '-2', md: { display: 'none' } })}
          size="xs"
        />
        <SearchInput
          {...searchInputProps}
          size="sm"
          className={css({ maxW: '2xs', mdDown: { display: 'none' } })}
        />
      </PageLayoutTopBar>
      <PageLayoutContent className={css({ pb: '20' })}>
        <DataList>
          {ui
            .match('pending', () => <DataListLoadingState />)
            .match('error', () => (
              <DataListErrorState retry={() => usersQuery.refetch()} />
            ))
            .match('empty', () => <DataListEmptyState />)
            .match('empty-search', ({ searchTerm }) => (
              <DataListEmptyState searchTerm={searchTerm} />
            ))
            .match('default', ({ items, searchTerm, total }) => (
              <>
                {!!searchTerm && (
                  <DataListRowResults
                    withClearButton
                    onClear={() => {
                      router.navigate({
                        to: '.',
                        search: { searchTerm: '' },
                        replace: true,
                      });
                    }}
                  >
                    {t('user:manager.list.searchResults', {
                      total,
                      searchTerm,
                    })}
                  </DataListRowResults>
                )}
                {items.map((item) => (
                  <DataListRow key={item.id} withHover>
                    <DataListCell className={css({ flex: 'none' })}>
                      <Avatar.Root>
                        <Avatar.Image
                          src={item.image ?? undefined}
                          alt={item.name ?? ''}
                        />
                        <Avatar.Fallback name={item.name ?? ''} />
                      </Avatar.Root>
                    </DataListCell>
                    <DataListCell>
                      <DataListText className={css({ fontWeight: 'medium' })}>
                        <Link to="/manager/users/$id" params={{ id: item.id }}>
                          {item.name}
                          <span
                            className={css({
                              position: 'absolute',
                              inset: '0',
                            })}
                          />
                        </Link>
                      </DataListText>
                      <DataListText
                        className={css({ textStyle: 'xs', color: 'fg.muted' })}
                      >
                        {item.email}
                      </DataListText>
                    </DataListCell>
                    <DataListCell
                      className={css({
                        flex: '0.5',
                        smDown: { display: 'none' },
                      })}
                    >
                      <Badge
                        variant={item.role === 'admin' ? 'solid' : 'outline'}
                      >
                        {item.role ?? '-'}
                      </Badge>
                    </DataListCell>
                    <DataListCell
                      className={css({
                        flex: '0.5',
                        smDown: { display: 'none' },
                      })}
                    >
                      <DataListText
                        className={cx(
                          css({ textStyle: 'xs', color: 'fg.muted' }),
                          !item.onboardedAt && css({ opacity: '0.6' })
                        )}
                      >
                        {item.onboardedAt ? (
                          <>
                            {t('user:common.onboardingStatus.onboardedAt', {
                              time: dayjs(item.onboardedAt).fromNow(),
                            })}
                          </>
                        ) : (
                          t('user:common.onboardingStatus.notOnboarded')
                        )}
                      </DataListText>
                    </DataListCell>
                  </DataListRow>
                ))}
                <DataListRow>
                  <DataListCell className={css({ flex: 'none' })}>
                    <Button
                      size="xs"
                      variant="outline"
                      disabled={!usersQuery.hasNextPage}
                      onClick={() => usersQuery.fetchNextPage()}
                      loading={usersQuery.isFetchingNextPage}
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
                        total,
                      })}
                    </DataListText>
                  </DataListCell>
                </DataListRow>
              </>
            ))
            .exhaustive()}
        </DataList>
      </PageLayoutContent>
    </PageLayout>
  );
};
