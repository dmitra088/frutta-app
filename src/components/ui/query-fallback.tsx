import type { FetchStatus } from '@tanstack/react-query';
import type { StyleProp, ViewStyle } from 'react-native';

import { getErrorMessage, isNotFoundError } from '@/lib/api/api-error';

import { ErrorState } from './error-state';
import { ScreenLoader } from './screen-loader';

export type QueryFallbackQuery = {
  error: unknown;
  isError: boolean;
  isLoading: boolean;
  isRefetching: boolean;
  fetchStatus: FetchStatus;
  refetch: () => Promise<unknown>;
};

export type QueryFallbackProps = {
  queries: readonly QueryFallbackQuery[];
  notFoundTitle?: string;
  notFoundMessage?: string;
  errorTitle?: string;
  errorMessage?: string;
  style?: StyleProp<ViewStyle>;
};

const DEFAULT_NOT_FOUND_MESSAGE = 'This content is no longer available.';

function isWaiting(query: QueryFallbackQuery) {
  return query.isLoading || query.fetchStatus === 'paused';
}

function getNotFoundMessage(error: unknown, notFoundMessage: string | undefined) {
  if (notFoundMessage) {
    return notFoundMessage;
  }
  return error ? getErrorMessage(error, DEFAULT_NOT_FOUND_MESSAGE) : DEFAULT_NOT_FOUND_MESSAGE;
}

export function QueryFallback({
  queries,
  notFoundTitle = 'Not found',
  notFoundMessage,
  errorTitle,
  errorMessage,
  style,
}: QueryFallbackProps) {
  if (queries.some(isWaiting)) {
    return <ScreenLoader style={style} />;
  }

  const failedQueries = queries.filter((query) => query.isError);
  const notFoundQuery = failedQueries.find((query) => isNotFoundError(query.error));

  if (notFoundQuery || failedQueries.length === 0) {
    return (
      <ErrorState
        title={notFoundTitle}
        message={getNotFoundMessage(notFoundQuery?.error, notFoundMessage)}
        style={style}
      />
    );
  }

  const retry = () => Promise.all(failedQueries.map((query) => query.refetch()));

  return (
    <ErrorState
      title={errorTitle}
      message={errorMessage}
      retrying={failedQueries.some((query) => query.isRefetching)}
      onRetry={retry}
      style={style}
    />
  );
}
