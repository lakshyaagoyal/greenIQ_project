import React from "react";
import ServerError from "../pages/ServerError";

/**
 * Error Boundary component that catches JavaScript errors anywhere in its
 * child component tree and displays a fallback UI instead of crashing.
 *
 * @component
 * @example
 * <ErrorBoundary>
 *   <MyComponent />
 * </ErrorBoundary>
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <ServerError
          errorMessage={this.state.error?.message}
          onRetry={() => {
            this.setState({ hasError: false, error: null });
            window.location.href = "/";
          }}
        />
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
