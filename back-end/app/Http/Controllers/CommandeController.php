<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\CommandeInfo;

class CommandeController extends Controller
{
    public function CommandeInfo(Request $request) {
        $newCommande = new CommandeInfo();
        $newCommande->name = $request->input('name');
        $newCommande->prenom = $request->input('prenom');
        $newCommande->number = $request->input('number');
        $newCommande->location = $request->input('location');
        $newCommande->status = $request->boolean('status');
        // dd($request->all());
        $newCommande->save();

        $foods = $request->input('foods', []);
        foreach ($foods as $food) {
            $newCommande->foods()->create([
                'nameFood' => $food['nameFood'],
                'prix' => $food['prix'],
                'total' => $food['total'],
                'quantity' => $food['quantity'],
            ]);
        }


        // return response()->json(['message' => 'Commande created successfully', 'commande' => $newCommande], 201);
        return response()->json([
        'message' => 'Commande created successfully',
        'commande' => $newCommande->load('foods')
    ], 201);
        // return response()->json($request->all());
    }
}
