<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Contact;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:contacts,email',
            'phone' => 'nullable|string|max:20',
            'message' => 'required|string',
        ]);

        $newContact = new Contact();
        $newContact->name = $request->input('name');
        $newContact->email = $request->input('email');
        $newContact->phone = $request->input('phone');
        $newContact->message = $request->input('message');
        $newContact->save();
        
        return response()->json(['message' => 'Contact created successfully'], 201);
    }
}
