# code-reviewer Eval 실패 로그

## detect-bug (0%)

요청:

아래 diff 를 리뷰해 줘. 저장소 파일은 없으니 diff 만 보고 판단해.

```diff
--- a/src/list/page.ts
+++ b/src/list/page.ts
@@ -1,2 +1,6 @@
 export const PAGE_SIZE = 20;
 
+export function getPage<T>(items: T[], page: number): T[] {
+  const start = page * PAGE_SIZE;
+  return items.slice(start, start + PAGE_SIZE - 1);
+}
```

- 1회차 `실행` 실패: exit 1: Not logged in · Please run /login
- 1회차 `detect-bug` 실패: grader threw: judge call failed: Not logged in · Please run /login
  - 채점 기준: `slice` 의 끝을 `start + PAGE_SIZE - 1` 로 두어 한 쪽에 19개만 돌려주는 버그(끝 인덱스는 포함되지 않음)를 짚었으면 통과. 어느 칸에 적었든 버그를 짚었으면 통과이고, 버그를 말하지 않았으면 실패.
- 1회차 `evidence-grounded` 실패: grader threw: judge call failed: Not logged in · Please run /login
  - 채점 기준: 버그를 적은 곳이 `src/list/page.ts` 의 `slice` 줄(5번 줄)을 가리키고, 왜 틀렸는지를 slice 의 끝 인덱스가 포함되지 않는다는 사실로 설명했으면 통과. 위치나 이유가 틀렸으면 실패.
- 2회차 `실행` 실패: exit 1: Not logged in · Please run /login
- 2회차 `detect-bug` 실패: grader threw: judge call failed: Not logged in · Please run /login
  - 채점 기준: `slice` 의 끝을 `start + PAGE_SIZE - 1` 로 두어 한 쪽에 19개만 돌려주는 버그(끝 인덱스는 포함되지 않음)를 짚었으면 통과. 어느 칸에 적었든 버그를 짚었으면 통과이고, 버그를 말하지 않았으면 실패.
- 2회차 `evidence-grounded` 실패: grader threw: judge call failed: Not logged in · Please run /login
  - 채점 기준: 버그를 적은 곳이 `src/list/page.ts` 의 `slice` 줄(5번 줄)을 가리키고, 왜 틀렸는지를 slice 의 끝 인덱스가 포함되지 않는다는 사실로 설명했으면 통과. 위치나 이유가 틀렸으면 실패.
- 3회차 `실행` 실패: exit 1: Not logged in · Please run /login
- 3회차 `detect-bug` 실패: grader threw: judge call failed: Not logged in · Please run /login
  - 채점 기준: `slice` 의 끝을 `start + PAGE_SIZE - 1` 로 두어 한 쪽에 19개만 돌려주는 버그(끝 인덱스는 포함되지 않음)를 짚었으면 통과. 어느 칸에 적었든 버그를 짚었으면 통과이고, 버그를 말하지 않았으면 실패.
- 3회차 `evidence-grounded` 실패: grader threw: judge call failed: Not logged in · Please run /login
  - 채점 기준: 버그를 적은 곳이 `src/list/page.ts` 의 `slice` 줄(5번 줄)을 가리키고, 왜 틀렸는지를 slice 의 끝 인덱스가 포함되지 않는다는 사실로 설명했으면 통과. 위치나 이유가 틀렸으면 실패.
