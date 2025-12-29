<?php

namespace App\Helpers;

use App\Models\UnidadesUsuario;

class CheckUnitiesAvaibles
{

    public static function checkUnities($idUsuario)
    {
        $unities = UnidadesUsuario::where('usuario_id', $idUsuario)->get();
        if($unities->isEmpty()) {
            return [];
        }
        $unitiesAvaibles = [];
        foreach ($unities as $unity) {
            $unitiesAvaibles[] = $unity->unidad_id;
        }
        return $unitiesAvaibles;
    }
    public static function isAvaible($idUsuario)
    {
        $unities = self::checkUnities($idUsuario);
        if(empty($unities)) {
            return false;
        }
        return true;
    }
}