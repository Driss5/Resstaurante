<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CommandeFood extends Model
{
    protected $table = 'commandes_food';
    protected $fillable = ['nameFood', 'prix', 'total', 'quantity', 'commande_info_id'];

    public function commandeInfo(){
        return $this->belongsTo(CommandeInfo::class, 'commande_info_id');
    }
}
