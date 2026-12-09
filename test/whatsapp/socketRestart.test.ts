import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  shouldHandleSocketClose,
  SocketRestartError,
} from '../../src/api/integrations/channel/whatsapp/helpers/socketRestart.helper';

test('ignora o close causado por um reinício intencional', () => {
  assert.equal(shouldHandleSocketClose(new SocketRestartError('restart')), false);
});

test('deixa um close real seguir as regras de reconexão', () => {
  assert.equal(shouldHandleSocketClose(new Error('restart')), true);
  assert.equal(shouldHandleSocketClose(undefined), true);
});

test('um close de reinício não suprime um close real seguinte', () => {
  const restart = new SocketRestartError('restart');
  assert.equal(shouldHandleSocketClose(restart), false);
  assert.equal(shouldHandleSocketClose(new Error('connection closed')), true);
  assert.equal(shouldHandleSocketClose(restart), false);
});
