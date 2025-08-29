<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CommandeInfo extends Model
{
    protected $table = 'commandes_infos';
    protected $fillable = ['name', 'prenom', 'number', 'location', 'status'];

    public function foods() {
        return $this->hasMany(CommandeFood::class, 'commande_info_id');
    }
}
