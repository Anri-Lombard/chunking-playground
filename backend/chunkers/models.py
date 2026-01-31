from pydantic import BaseModel, field_validator, ValidationInfo


class Chunk(BaseModel):
    text: str
    start: int
    end: int

    @field_validator('end')
    @classmethod
    def end_after_start(cls, v: int, info: ValidationInfo) -> int:
        if 'start' in info.data and v < info.data['start']:
            raise ValueError('end must be >= start')
        return v
