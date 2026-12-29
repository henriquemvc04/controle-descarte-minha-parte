-- -----------------------------------------------------
-- SETOR
-- -----------------------------------------------------
CREATE TABLE setor (
    id_setor  INT AUTO_INCREMENT PRIMARY KEY,
    nome      VARCHAR(100) NOT NULL UNIQUE,
    descricao VARCHAR(200)
);

-- -----------------------------------------------------
-- LOCAL_ARMAZENAMENTO
-- -----------------------------------------------------
CREATE TABLE local_armazenamento (
    id_local          INT AUTO_INCREMENT PRIMARY KEY,
    nome              VARCHAR(100) NOT NULL UNIQUE,
    capacidade_maxima DECIMAL(10,2) NOT NULL,
    descricao         VARCHAR(200),
    CONSTRAINT ck_local_capacidade
        CHECK (capacidade_maxima > 0)
);

