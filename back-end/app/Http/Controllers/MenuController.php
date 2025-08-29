<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Menu;

class MenuController extends Controller
{
    public function PopulaireMenu() {
        $populaire = Menu::where('populaire', true)->take(3)->get();
        return response()->json($populaire);
    }

    public function menu(Request $request) {
        $category = $request->query('category', 'all');

        $query = Menu::query();

        if ($category !== 'all') {
            $query->where('categorie', $category);
        }

        $menu = $query->paginate(6);

        return response()->json($menu);
    }
}
