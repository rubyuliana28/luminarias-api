import { IsIn, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator';

// Los estados válidos de una luminaria, en un solo lugar
export const ESTADOS_LUMINARIA = ['encendida', 'apagada', 'en_mantenimiento'];

export class CreateLuminariaDto {
  @IsOptional()
  @IsString()
  @MaxLength(20)
  codigo?: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  direccion?: string;

  @IsString()
  @IsNotEmpty()
  sector: string;

  @IsInt()
  @Min(1)
  potencia: number;

  @IsOptional()
  @IsIn(ESTADOS_LUMINARIA)
  estado?: string;
}