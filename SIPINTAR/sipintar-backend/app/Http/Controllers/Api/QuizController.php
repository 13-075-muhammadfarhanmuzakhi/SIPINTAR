<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Quiz;
use App\Models\Submission;

class QuizController extends Controller
{
    public function index()
    {
        $quizzes = Quiz::with('submissions')->get();
        return response()->json(['quizzes' => $quizzes], 200);
    }

    public function store(Request $request)
    {
        $quiz = new Quiz();
        $quiz->classroom_id = $request->class_id;
        $quiz->title = $request->title;
        $quiz->questions_list = json_encode($request->questions); 
        $quiz->save();

        return response()->json([
            'message' => 'Kuis berhasil disimpan',
            'quiz' => [
                'id' => $quiz->id,
                'title' => $quiz->title,
                'questionsList' => $request->questions,
                'submissions' => []
            ]
        ], 201);
    }

    public function submit(Request $request)
    {
        $quiz = Quiz::find($request->quiz_id);
        $questions = json_decode($quiz->questions_list, true);
        $studentAnswers = $request->answers; 

        $totalQuestions = count($questions);
        $correctCount = 0;

        foreach ($questions as $index => $q) {
            if ($q['type'] === 'PG') {
                $chosen = $studentAnswers[$index] ?? '';
                if (strtoupper($chosen) === strtoupper($q['correct'])) {
                    $correctCount++;
                }
            } else {
                if (!empty($studentAnswers[$index])) {
                    $correctCount++;
                }
            }
        }

        $score = $totalQuestions > 0 ? round(($correctCount / $totalQuestions) * 100) : 0;

        $sub = new Submission();
        $sub->quiz_id = $quiz->id;
        $sub->student_name = $request->student_name;
        $sub->score = $score;
        $sub->save();

        $updatedQuiz = Quiz::with('submissions')->find($request->quiz_id);

        return response()->json([
            'score' => $score,
            'quiz' => $updatedQuiz
        ], 200);
    }
}