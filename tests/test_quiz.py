"""Tests for the quiz: which replies from the model become questions."""

from __future__ import annotations

import asyncio
import json
from typing import Any

import pytest
from fastapi import HTTPException

from serverless.backend import index as backend

EXCERPTS = [{"filename": "Course/pricing.pdf"}, {"filename": "Course/strategy.pdf"}]


def _question(**changes: Any) -> dict[str, Any]:
    """A well-formed question as the model returns it."""
    question = {
        "question": "Q?",
        "options": ["right", "b", "c", "d"],
        "answer": 0,
        "explanation": "Because.",
        "source": 2,
    }
    return {**question, **changes}


def test_the_answer_follows_its_option_and_the_source_is_a_real_filename():
    """Options are shuffled without losing which one is correct."""
    [parsed] = backend.parse_quiz(json.dumps({"questions": [_question()]}), EXCERPTS)

    assert parsed["options"][parsed["answer"]] == "right"
    assert parsed["source"] == "Course/strategy.pdf"


@pytest.mark.parametrize(
    "changes",
    [
        {"options": ["a", "b", "c"]},
        {"options": ["a", "a", "b", "c"]},
        {"answer": 4},
        {"source": 0},
        {"source": 3},
        {"explanation": ""},
    ],
)
def test_a_broken_question_is_dropped(changes):
    """A question that can't be scored or sourced is left out."""
    assert backend.parse_quiz(json.dumps({"questions": [_question(**changes)]}), EXCERPTS) == []


def test_a_reply_that_is_not_json_gives_no_questions():
    """Prose instead of JSON is not an error here; the endpoint asks the student to retry."""
    assert backend.parse_quiz("Sorry, I can't.", EXCERPTS) == []


def test_no_ticked_documents_means_no_search():
    """An empty selection is refused before anything is searched or sent to the model."""
    with pytest.raises(HTTPException) as refused:
        asyncio.run(backend.quiz(backend.QuizRequest(document_ids=[])))

    assert refused.value.status_code == 400
