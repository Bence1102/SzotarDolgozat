<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Tema extends Model
{
    protected $table='temas';
    public function szavak(){
        return $this->hasMany(Szavak::class,'temaId');
    }
}
