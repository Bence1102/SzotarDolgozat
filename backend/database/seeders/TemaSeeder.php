<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TemaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('temas')->insert([
            [
                'id' => 1,
                'temanev' => 'Egyszerű szavak',
            ],
            [
                'id' => 2,
                'temanev' => 'Nehezebb szavak',
            ]
        ]);
    }
}
