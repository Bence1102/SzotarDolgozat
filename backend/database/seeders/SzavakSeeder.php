<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class SzavakSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('szavaks')->insert([
            [
                'id' => 1,
                'Angol' => 'beautiful',
                'Magyar' => 'kiváncsi',
                'temaId' => 1,
            ],
            [
                'id' => 2,
                'Angol' => 'diligent',
                'Magyar' => 'szorgalmas',
                'temaId' => 1,
            ],
            [
                'id' => 3,
                'Angol' => 'curious',
                'Magyar' => 'kiváncsi',
                'temaId' => 1,
            ],
             [
                'id' => 4,
                'Angol' => 'leg',
                'Magyar' => 'láb',
                'temaId' => 2,
            ],
            [
                'id' => 5,
                'Angol' => 'computer hacking',
                'Magyar' => 'számítógép hekkelés',
                'temaId' => 2,
            ],
            [
                'id' => 6,
                'Angol' => 'internet surfing',
                'Magyar' => 'Internet szörfölés',
                'temaId' => 2,
            ],
        ]);
    }
}
