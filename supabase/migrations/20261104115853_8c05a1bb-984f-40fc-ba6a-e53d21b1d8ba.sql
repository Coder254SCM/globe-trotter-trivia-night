-- Ensure a failed question is stored only once per user, so the Ultimate Quiz
-- never shows the same question twice and the existing upsert succeeds.
DELETE FROM public.failed_questions a
USING public.failed_questions b
WHERE a.user_id = b.user_id
  AND a.question_id = b.question_id
  AND a.id > b.id;

ALTER TABLE public.failed_questions
  ADD CONSTRAINT failed_questions_user_question_unique UNIQUE (user_id, question_id);