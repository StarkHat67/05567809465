/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { PublicMenuPage } from './components/PublicMenuPage.tsx';

export default function App() {
  return (
    <ErrorBoundary>
      <PublicMenuPage />
    </ErrorBoundary>
  );
}
