import { IsNumber, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';
 
export class PaginationFilter {
	@IsOptional()
	@Type(() => Number)
	@IsNumber()
	@ApiPropertyOptional({
		minimum: 1,
		maximum: 100,
		title: 'Limit',
		format: 'int32',
		default: 10,
	})
	limit?: number;

	@IsOptional()
	@Type(() => Number)
	@IsNumber()
	@ApiPropertyOptional({
		minimum: 0,
		title: 'Page',
		format: 'int32',
		default: 0,
	})
	offset?: number;
}