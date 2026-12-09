// Port de evolution-foundation/evolution-api#2830: o close emitido por um reinício
// intencional (restartConnection) é marcado com SocketRestartError e ignorado pelo
// connectionUpdate, para que só uma conexão nova seja aberta.
export class SocketRestartError extends Error {}

export function shouldHandleSocketClose(error: unknown): boolean {
  return !(error instanceof SocketRestartError);
}
