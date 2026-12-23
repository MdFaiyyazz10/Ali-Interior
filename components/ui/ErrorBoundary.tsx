"use client";

import { Component, type ReactNode } from "react";

/** If anything in the 3D tree throws (e.g. WebGL context failure), show the fallback instead of crashing the page. */
export class ErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { /* swallow: fallback is already shown */ }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}
