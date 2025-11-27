import React from "react";

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
    this.setState({
      error,
      errorInfo
    });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
          <div className="card shadow-sm" style={{ maxWidth: 600 }}>
            <div className="card-body">
              <h5 className="card-title text-danger">Something went wrong</h5>
              <p className="card-text">
                We're sorry, but something unexpected happened. Please try refreshing the page.
              </p>

              {this.state.error && (
                <div className="mt-3">
                  <details className="small">
                    <summary className="text-muted" style={{ cursor: "pointer" }}>
                      Error details
                    </summary>
                    <pre className="mt-2 p-2 bg-light border rounded" style={{ fontSize: "0.75rem", overflow: "auto" }}>
                      {this.state.error.toString()}
                      {this.state.errorInfo && this.state.errorInfo.componentStack}
                    </pre>
                  </details>
                </div>
              )}

              <div className="d-flex gap-2 mt-3">
                <button
                  className="btn btn-primary"
                  onClick={() => window.location.reload()}
                >
                  Reload Page
                </button>
                <button
                  className="btn btn-outline-secondary"
                  onClick={this.handleReset}
                >
                  Try Again
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
