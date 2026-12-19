import { useQueryErrorResetBoundary } from "@tanstack/react-query";
import { Suspense, type ReactNode } from "react";
import ErrorBoundary from "react-native-error-boundary";
import LoadingScreen from "./LoadingScreen";

type ScreenBoundaryProps = {
  children: ReactNode;
  fallback?: ReactNode;
};

/** App-level error + suspense boundary mounted by each route file. */
export default function ScreenBoundary({
  children,
  fallback = <LoadingScreen />,
}: ScreenBoundaryProps) {
  const { reset } = useQueryErrorResetBoundary();

  return (
    <ErrorBoundary onError={reset}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </ErrorBoundary>
  );
}
