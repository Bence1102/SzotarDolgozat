<?php

namespace App\Http\Controllers;

use App\Models\Szavak;
use App\Models\Tema;
use Illuminate\Http\Request;

class SzavakController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Szavak::with('tema')->get();
    }

    public function byTema($id)
    {
        return Tema::where('temanev',$id)->get();
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(Szavak $szavak)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Szavak $szavak)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Szavak $szavak)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Szavak $szavak)
    {
        //
    }
}
