<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Classroom; 
use App\Models\Module;    
use App\Models\Task;      

class ClassroomController extends Controller
{
    public function index()
    {
        $classes = Classroom::with(['weeks.materials', 'weeks.tasks'])->get(); 
        return response()->json(['classes' => $classes], 200);
    }

    public function show($id)
    {
        $classroom = Classroom::with(['weeks.materials', 'weeks.tasks'])->find($id);

        if (!$classroom) {
            return response()->json(['message' => 'Kelas tidak ditemukan'], 404);
        }

        return response()->json(['classroom' => $classroom], 200);
    }

    public function store(Request $request)
    {
        $classroom = new Classroom();
        $classroom->title = $request->title;
        $classroom->instructor = $request->instructor;
        $classroom->token = $request->token;
        $classroom->schedule = $request->schedule;
        $classroom->save();

        return response()->json([
            'message' => 'Kelas berhasil dibuat',
            'classroom' => $classroom
        ], 201);
    }

    public function join(Request $request)
    {
        $classroom = Classroom::where('token', $request->token)->first();

        if (!$classroom) {
            return response()->json(['message' => 'Token tidak valid'], 404);
        }

        $updatedClasses = Classroom::all(); 
        return response()->json(['classes' => $updatedClasses], 200);
    }

    public function uploadModule(Request $request)
    {
        $request->validate([
            'file_modul' => 'required|mimes:pdf,doc,docx|max:10240',
            'week_number' => 'required',
            'class_id' => 'required'
        ]);

        if ($request->hasFile('file_modul')) {
            $file = $request->file('file_modul');
            $fileName = $file->getClientOriginalName();
            $file->storeAs('public/moduls', $fileName);

            $module = new Module();
            $module->classroom_id = $request->class_id;
            $module->week_number = $request->week_number;
            $module->file_path = $fileName;
            $module->save();

            return response()->json(['file_name' => $fileName], 200);
        }

        return response()->json(['message' => 'File kosong'], 400);
    }

    public function createTask(Request $request)
    {
        $task = new Task();
        $task->classroom_id = $request->class_id;
        $task->title = $request->title;
        $task->deadline = $request->deadline; 
        $task->save();

        return response()->json([
            'message' => 'Tugas berhasil terbit',
            'task' => $task
        ], 201);
    }
}