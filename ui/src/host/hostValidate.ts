import type { CodefyUIPluginAPI, SerializedGraph } from '../sdk/types';
import type { ValidatePort, ValidationResult } from './ports';

/**
 * `POST /api/graph/validate`.
 *
 * The editor's validator reports EVERY problem at once rather than stopping at
 * the first, and its messages are written to be acted on — "connect:
 * incompatible types TENSOR -> IMAGE", "Graph has no entry points. Add a Start
 * node..." Those strings go straight into an agent's repair turn and into the
 * lesson's report, so this port passes them through untouched.
 *
 * Nothing here throws. A step that cannot be checked is a step whose
 * verification failed, and the pipeline has to be able to record that and keep
 * going; losing a half-built lesson because the session token rotated when the
 * server restarted would be a much worse outcome than an unverified step.
 */
export function createValidatePort(api: CodefyUIPluginAPI): ValidatePort {
  return {
    async validate(graph: SerializedGraph): Promise<ValidationResult> {
      let response: Response;
      try {
        response = await api.http.fetch('/api/graph/validate', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(graph),
        });
      } catch (err) {
        return { valid: false, errors: [`validate request failed: ${describe(err)}`] };
      }

      if (!response.ok) {
        return {
          valid: false,
          errors: [`validate returned HTTP ${response.status}: ${await peek(response)}`],
        };
      }

      let body: unknown;
      try {
        body = await response.json();
      } catch {
        return { valid: false, errors: ['validate returned a body that is not JSON'] };
      }

      const record = body as { valid?: unknown; errors?: unknown };
      return {
        valid: record.valid === true,
        errors: Array.isArray(record.errors) ? record.errors.map(String) : [],
      };
    },
  };
}

function describe(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

/** A short excerpt of an error body — enough to recognise, short enough to log. */
async function peek(response: Response): Promise<string> {
  try {
    return (await response.text()).slice(0, 200);
  } catch {
    return '(no body)';
  }
}
