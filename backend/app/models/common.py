from typing import Annotated, Any, Callable
from pydantic import BeforeValidator

PyObjectId = Annotated[str, BeforeValidator(str)]
