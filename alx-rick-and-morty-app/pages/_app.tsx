import client from "@/graphql/apolloClient";
import "@/styles/globals.css";
import { ApolloProvider } from "@apollo/client/react";
import type { AppProps } from "next/app";
import ErrorBoundary from "@/components/ErrorBoundary"

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ApolloProvider client={client}>
      <ErrorBoundary>
    <Component {...pageProps} />;
    </ErrorBoundary>
    </ApolloProvider>
  )
}
